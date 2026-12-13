# The versioned filter: an asset's URL with ?v= and a hash of what it is made from, so that the URL
# changes when the file does, and browsers fetch it again: {{ "/assets/download.js" | versioned |
# relative_url }}. The server lets browsers keep such URLs for good (infra's fs-uae.net.caddy).
#
# A file copied as it is (the scripts) is hashed itself. A stylesheet made by Sass (main.css from
# main.scss) is hashed from every Sass file it may import: the site's and the theme's.
require "digest"

module FsUae
  module Versioned
    @hashes = {}

    class << self
      attr_reader :hashes

      def hash_for(site, path)
        hashes[path] ||= begin
          digest = Digest::SHA256.new
          sources(site, path).each { |file| digest << file << "\0" << File.binread(file) << "\0" }
          digest.hexdigest[0, 12]
        end
      end

      def sources(site, path)
        file = File.join(site.source, path)
        return [file] if File.file?(file)

        scss = file.sub(/\.css\z/, ".scss")
        raise ArgumentError, "versioned: no file for #{path} in the site" unless path.end_with?(".css") && File.file?(scss)

        sass_dirs = [File.dirname(scss), File.join(site.source, "_sass")]
        sass_dirs << site.theme.sass_path if site.theme&.sass_path
        sass_dirs.flat_map { |dir| Dir.glob(File.join(dir, "**", "*.{scss,sass}")) }.uniq.sort
      end
    end

    def versioned(path)
      site = @context.registers[:site]
      "#{path}?v=#{Versioned.hash_for(site, path.sub(%r{\A/}, ""))}"
    end
  end
end

# The files may change between builds (jekyll serve).
Jekyll::Hooks.register :site, :after_reset do
  FsUae::Versioned.hashes.clear
end

Liquid::Template.register_filter(FsUae::Versioned)
