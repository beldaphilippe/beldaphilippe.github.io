let
  pkgs = import <nixpkgs> {};
in pkgs.mkShell {
  packages = with pkgs; [
    nodejs_26
    (python312.withPackages (python-pkgs: with python-pkgs; [
    ]))
  ];
}
