The following tool must be installed on your machine:

- mkcert

On macOS, use Homebrew
brew install mkcert
brew install nss # if you use Firefox

Use mkcert to generate a certificate for localhost. Run the following command in a new terminal window from your project's tools/cert directory:

```cmd
mkcert localhost
```

> 💡 **Tip:** Ensure that after installing mkcert, you run mkcert -install to install the local certificate authority (CA).

This will generate two signed certificate files: localhost.pem (certificate) and localhost-key.pem (private key), inside your project's tools/cert directory.

Inside your project's root directory, run the following command to start the proxy:

```cmd
npx local-ssl-proxy --source 443 --target 8081 --cert tools\certs\localhost.pem --key tools\certs\localhost-key.pem
```

Tip: local-ssl-proxy is a tool that creates a proxy server that forwards HTTPS traffic from port 443 to your Expo dev server on port 8081.
This creates a proxy that forwards HTTPS traffic from port 443 to your Expo dev server on port 8081.

Open https://localhost in your browser to access your app. Your Expo app is now running with HTTPS.
