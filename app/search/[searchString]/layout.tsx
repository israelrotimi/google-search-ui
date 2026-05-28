import Header from "@/components/Header";
import SearchBar from "@/components/SearchBar";

type Param = {
  params: {
    searchString: string;
  };
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
}> &
  Param) {
    const { searchString } =  await params
    const decodedSearchString = decodeURI(searchString)
  return (
    <div
    className="flex flex-col items-center justify-center gap-10
    w-full min-h-screen">
      <Header />
      <SearchBar value={decodedSearchString} />
      <div 
      className="w-full min-h-screen">{children}</div>
    </div>
  )
}
