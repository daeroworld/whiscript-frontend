export default function Footer() {
    return (
        <footer className="border-t bg-white mt-auto">
            <div className="container mx-auto px-4 py-6">
              <div className="flex flex-col md:flex-row justify-between items-center">
                <p className="text-sm text-gray-600">
                  © {new Date().getFullYear()} 대로. All rights reserved.
                </p>
                <div className="flex space-x-6 mt-4 md:mt-0">
                  <a 
                    href="/privacy" 
                    className="text-sm text-gray-600 hover:text-gray-900"
                  >
                    Privacy Policy
                  </a>
                  <a 
                    href="/terms" 
                    className="text-sm text-gray-600 hover:text-gray-900"
                  >
                    Terms of Service
                  </a>
                  <a 
                    href="/contact" 
                    className="text-sm text-gray-600 hover:text-gray-900"
                  >
                    Contact
                  </a>
                </div>
              </div>
            </div>
          </footer>
    )
}

