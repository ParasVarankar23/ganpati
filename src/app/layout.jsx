import "./globals.css";

export const metadata = {
  title: "श्री गणेशोत्सव २०२६ | वरणकर परिवार",
  description: "Ganesh Festival Invitation",
};

export default function RootLayout({ children }) {
  return (
    <html lang="mr">
      <body>{children}</body>
    </html>
  );
}