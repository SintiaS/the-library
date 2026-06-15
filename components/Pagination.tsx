import Link from "next/link";

type PaginationProps = {
  numberOfItems: number;
  page: number;
  href: string;
};

export default function Pagination({ numberOfItems, page, href }: PaginationProps) {
  const numberOfPages = Math.ceil(numberOfItems / 10);
  const separator = href.includes("?") ? "&" : "?";

  return (
     <div className="mt-8 flex gap-4">
      {page > 1 && 
      <Link href={`${href}${separator}page=${page - 1}`}>{"<-"}</Link>}

      <span>
      {page} of {numberOfPages}
      </span>

      {page < numberOfPages && (
        <Link href={`${href}${separator}page=${page + 1}`}>{"->"}</Link>
      )}
    </div>
  );
  }