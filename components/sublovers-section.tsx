import Link from "next/link"
import Image from "next/image"

export function SubloversSection() {
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">More ideas for your next purchase:</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Customer Favorites */}
        <Link href="/favorites" className="block bg-zinc-900 text-white rounded-lg overflow-hidden">
          <div className="p-6">
            <h3 className="text-xl font-bold mb-2">CUSTOMER</h3>
            <h4 className="text-lg mb-4">FAVORITES</h4>
            <p className="text-sm mb-2">Products our customers</p>
            <p className="text-sm">love and recommend</p>
          </div>
        </Link>

        {/* Featured Collections */}
        <Link href="/collections" className="block bg-primary text-white rounded-lg overflow-hidden">
          <div className="p-6">
            <h3 className="text-xl font-bold mb-2">FEATURED</h3>
            <h4 className="text-lg mb-4">COLLECTIONS</h4>
            <p className="text-sm mb-2">Curated selections</p>
            <p className="text-sm">for every style</p>
          </div>
        </Link>
      </div>

      {/* Mimonoar - Dia do Escritor */}
      {/* <div className="mt-8 bg-zinc-100 rounded-lg p-4">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-2/3 flex items-center">
            <div className="mr-4">
              <Image
                src="/placeholder.svg?key=v2ofz"
                alt="Featured product"
                width={120}
                height={120}
                className="rounded-full"
              />
            </div>
            <div>
              <div className="flex items-center">
                <div className="bg-red-600 rounded-full h-4 w-4 mr-2"></div>
                <h3 className="font-bold text-lg">LIVE NOW</h3>
              </div>
              <h4 className="text-sm font-medium mb-2">EXCLUSIVE DEALS EVENT</h4>
              <p className="text-sm">Shop limited-time offers</p>
              <p className="text-sm">Available today on our app</p>
            </div>
          </div>
          <div className="md:w-1/3 mt-4 md:mt-0 flex justify-end">
            <Image src="/qr-code.png" alt="QR Code" width={100} height={100} className="rounded-md" />
          </div>
        </div>
      </div> */}
    </div>
  )
}
