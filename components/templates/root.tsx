import Footer from "../organisms/footer"
import Header from "../organisms/header"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
    return (
        <div className="min-h-screen flex flex-col">
          {/* Header/Navigation */}
          <Header></Header>

          {/* Main Content */}
          
            {children}
      

          {/* Footer */}
          <Footer></Footer>
        </div>
    )
}