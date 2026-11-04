# Updating the upstream version

This package wraps [WordPress](https://github.com/WordPress/WordPress). Each package release pins a specific WordPress core version (downloaded by the `Dockerfile`'s `ARG WORDPRESS_VERSION`) and a specific MariaDB image (`mariadb:<x.y.z>` in `startos/manifest/index.ts`).

## Determining the upstream version

- **WordPress core** — current stable from the WordPress version-check endpoint:

  ```sh
  curl -s 'https://api.wordpress.org/core/version-check/1.7/' \
    | jq -r '.offers[0].version'
  ```

- **MariaDB** — current LTS tag on Docker Hub. Check what `mariadb:lts` resolves to and pin the exact `<major>.<minor>.<patch>` form rather than the moving tag.

## Applying the bump

- **WordPress core**: bump `ARG WORDPRESS_VERSION` in `Dockerfile`. Update `ARG WORDPRESS_SHA1` to the published checksum from `https://wordpress.org/wordpress-<version>.tar.gz.sha1`; the build fails on a mismatch. (WordPress.org publishes `.sha1` and `.md5` only.)
- **MariaDB**: bump `images.mariadb.source.dockerTag` in `startos/manifest/index.ts`.
