{
  description = "gruenekarte development environment";

  inputs = {
    nixpkgs.url = "github:nixos/nixpkgs?ref=nixos-unstable";
  };

  outputs = {
    self,
    nixpkgs,
    ...
  } @ inputs: let
    pkgs = import nixpkgs {
      system = "x86_64-linux";
      config.allowUnfree = true;
    };
  in {
    devShells."x86_64-linux".default = pkgs.mkShell {
      packages = [
        pkgs.javaPackages.compiler.temurin-bin.jdk-21
        pkgs.maven
        pkgs.nodejs_24
      ];

      shellHook = ''
        # initialize direnv, if missing
        if [ ! -f .envrc ]; then
          echo "Initializing direnv..."
          echo "use flake" >> .envrc && direnv allow
        fi
      '';
    };
  };
}
