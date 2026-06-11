const page = async ({ params }: { params: { searchString: string }}) => {
  const {searchString} = await params
  return (
    <div
      className="flex flex-col items-center gap-3">
        {searchString}
    </div>
  )
}

export default page