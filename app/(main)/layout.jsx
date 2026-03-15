import { ClerkProvider } from "@clerk/nextjs";



export default function RootLayout({ children }) {
  return(
    
      <html lang="en">
        <body>
          {children}
        </body>

      </html>
    
  )
}