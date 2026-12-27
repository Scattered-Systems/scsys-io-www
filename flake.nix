{
  description = "Scattered-Systems Next.js development shell";

  inputs.nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";

  outputs =
    { nixpkgs, ... }:
    let
      systems = [ "aarch64-darwin" "x86_64-darwin" "aarch64-linux" "x86_64-linux" ];
      daggerPlatforms = {
        aarch64-darwin = {
          archive = "darwin_arm64";
          sha256 = "6dde9653f8d1427c4a96bdaf9c50df3a1bf09e0058dfa0dc11bcb1cde6314d76";
        };
        x86_64-darwin = {
          archive = "darwin_amd64";
          sha256 = "8dfffd28c0baabf663710bac76be50af1cc2a488a7ed002d01879b3ea3066643";
        };
        aarch64-linux = {
          archive = "linux_arm64";
          sha256 = "3bd21392876d756babee16db158187a142f774a9c30f74a6cd04f4c5994053b0";
        };
        x86_64-linux = {
          archive = "linux_amd64";
          sha256 = "c904337c5b2bb118dfbb56531a36e927bc32310211a13550c2c23bcb2de7db9d";
        };
      };
    in
    {
      devShells = nixpkgs.lib.genAttrs systems (
        system:
        let
          pkgs = import nixpkgs { inherit system; };
          platform = daggerPlatforms.${system};
          dagger = pkgs.stdenvNoCC.mkDerivation rec {
            pname = "dagger";
            version = "1.0.0";
            src = pkgs.fetchurl {
              url = "https://github.com/dagger/dagger/releases/download/v${version}/dagger_v${version}_${platform.archive}.tar.gz";
              inherit (platform) sha256;
            };
            sourceRoot = ".";
            dontBuild = true;
            installPhase = ''
              runHook preInstall
              install -Dm755 dagger "$out/bin/dagger"
              runHook postInstall
            '';
          };
        in
        {
          default = pkgs.mkShell {
            packages = [ pkgs.nodejs_24 pkgs.bun pkgs.git dagger ];
            NEXT_TELEMETRY_DISABLED = "1";
          };
        }
      );
    };
}
