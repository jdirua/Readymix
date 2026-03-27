{ pkgs, ... }: {
  # The Nixpkgs channel to use.
  channel = "stable-24.05"; # Or "unstable"

  # A list of packages to install from the specified channel.
  packages = [
    pkgs.nodejs_22 # Installs Node.js version 22.
    pkgs.nodePackages.firebase-tools # Installs Firebase CLI tools.
    pkgs.git # Installs Git.
  ];

  # Environment variables to define within the workspace.
  env = {
    VITE_FIREBASE_API_KEY = "AIzaSyCIYUTsBxleCQ436MH_TK5VsofnjDTArq0";
    VITE_FIREBASE_AUTH_DOMAIN = "png-rmc-78938734-853a8.firebaseapp.com";
    VITE_FIREBASE_PROJECT_ID = "png-rmc-78938734-853a8";
    VITE_FIREBASE_STORAGE_BUCKET = "png-rmc-78938734-853a8.firebasestorage.app";
    VITE_FIREBASE_MESSAGING_SENDER_ID = "727203409038";
    VITE_FIREBASE_APP_ID = "1:727203409038:web:eff88400ae25d99de86ddf";
    VITE_FIREBASE_MEASUREMENT_ID = "G-QW8B26GWF2"; # Replace with your measurement ID
  };

  idx = {
    # VS Code extensions to install from the Open VSX Registry.
    extensions = [
      "bradlc.vscode-tailwindcss" # Tailwind CSS IntelliSense.
    ];

    # Workspace lifecycle hooks.
    workspace = {
      # Runs when the workspace is first created.
      onCreate = {
        # Install npm dependencies from package.json.
        npm-install = "npm install";
      };
      # Runs every time the workspace is (re)started.
      onStart = {
        # Start the development server.
        dev-server = "npm run dev";
      };
    };

    # Configure a web preview for your application.
    previews = {
      enable = true;
      previews = {
        web = {
          # The command to start the web preview.
          command = ["npm" "run" "dev" "--" "--port" "$PORT"];
          manager = "web";
        };
      };
    };
  };
}
