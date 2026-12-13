# The versioned filter: a file's URL with ?v= and a hash of what it is made from, so that the URL
# changes when the file does, and browsers fetch it again: {{ "/assets/download.js" | versioned |
# relative_url }}. The server lets browsers keep such URLs for good (infra's fs-uae.net.caddy).
#
# A file copied as it is (the scripts, the icons) is hashed itself. A stylesheet made by Sass
# (main.css from main.scss) is hashed from every Sass file it may import (the site's and the
# theme's) and every file under /assets/ they link with url(), such as the fonts: in the stylesheet
# those links get their own ?v= (below), as Sass partials cannot use the filter.
require "digest"

module FsUae
  module Versioned
    ASSET_URL = %r{url\(\s*(["']?)(/assets/[^"'()?#\s]+)\1\s*\)}

    @hashes = {}

    class << self
      attr_reader :hashes

      # path: the file's path in the site, without the leading slash.
      def hash_for(site, path)
        hashes[path] ||= begin
          digest = Digest::SHA256.new
          sources(site, path).each { |name, file| digest << name << "\0" << File.binread(file) << "\0" }
          digest.hexdigest[0, 12]
        end
      end

      def url(site, path)
        "#{path}?v=#{hash_for(site, path.sub(%r{\A/}, ""))}"
      end

      # The files the file at path is made from: [name, file] each, the name relative to its folder,
      # so that the hash is the same on every computer.
      def sources(site, path)
        file = File.join(site.source, path)
        return [[path, file]] if File.file?(file)

        scss = file.sub(/\.css\z/, ".scss")
        raise ArgumentError, "versioned: no file for #{path} in the site" unless path.end_with?(".css") && File.file?(scss)

        # [the folder the names are relative to, the folder to look in]
        sass_dirs = [[site.source, File.dirname(scss)], [site.source, File.join(site.source, "_sass")]]
        sass_dirs << [site.theme.sass_path, site.theme.sass_path] if site.theme&.sass_path
        sass = sass_dirs.flat_map do |base, dir|
          Dir.glob(File.join(dir, "**", "*.{scss,sass}")).sort.map { |found| [found.delete_prefix(base + "/"), found] }
        end
        linked = sass.flat_map { |_, found| File.read(found, encoding: "UTF-8").scan(ASSET_URL).map { |_, url| url.delete_prefix("/") } }
        sass + linked.uniq.sort.map do |linked_path|
          linked_file = File.join(site.source, linked_path)
          raise ArgumentError, "versioned: no file for #{linked_path} (url() in the Sass files)" unless File.file?(linked_file)

          [linked_path, linked_file]
        end
      end
    end

    def versioned(path)
      Versioned.url(@context.registers[:site], path)
    end
  end
end

# The files may change between builds (jekyll serve).
Jekyll::Hooks.register :site, :after_reset do
  FsUae::Versioned.hashes.clear
end

# The stylesheets' links to files under /assets/, such as the fonts, with their ?v=.
Jekyll::Hooks.register :pages, :post_render do |page|
  next unless page.output_ext == ".css"

  page.output = page.output.gsub(FsUae::Versioned::ASSET_URL) do
    quote = Regexp.last_match(1)
    "url(#{quote}#{FsUae::Versioned.url(page.site, Regexp.last_match(2))}#{quote})"
  end
end

Liquid::Template.register_filter(FsUae::Versioned)
