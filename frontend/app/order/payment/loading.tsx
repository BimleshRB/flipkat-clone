export default function Loading() {
  return (
    <div className="container-lg py-12 flex items-center justify-center min-h-screen">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-muted-foreground">Processing payment...</p>
      </div>
    </div>
  )
}
