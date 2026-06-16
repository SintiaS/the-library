import Link from "next/link";
import { MdOutlineArrowCircleLeft } from "react-icons/md";
import { MdOutlineArrowCircleRight } from "react-icons/md";



type PaginationProps = {
  numberOfItems: number;
  page: number;
  href: string;
};

export default function Pagination({ numberOfItems, page, href }: PaginationProps) {
  const numberOfPages = Math.ceil(numberOfItems / 10);
  const separator = href.includes("?") ? "&" : "?";

  return (
     <div className="mt-8 flex items-center justify-center gap-4">
      {page > 1 && 
      <Link href={`${href}${separator}page=${page - 1}`}><MdOutlineArrowCircleLeft className="h-15 w-15 text-blue-900 hover:text-blue-700" /></Link>}

      <span className="text-xl font-normal text-blue-900">
      {page} av {numberOfPages}
      </span>

      {page < numberOfPages && (
        <Link href={`${href}${separator}page=${page + 1}`}><MdOutlineArrowCircleRight className="h-15 w-15 text-blue-900 hover:text-blue-700" /></Link>
      )}
    </div>
  );
  }