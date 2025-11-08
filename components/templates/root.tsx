import Footer from "../organisms/footer"
import Header from "../organisms/header"

export default function Root({
  children,
}: {
  children: React.ReactNode
}) {
    return (
        <div className="min-h-screen flex flex-col">
          {/* Header/Navigation */}
          <Header></Header>

          {/* Main Content */}
          <main className="flex-1 bg-gray-50">
            {children}
          </main>

          {/* Footer */}
          <Footer></Footer>
        </div>
    )
}