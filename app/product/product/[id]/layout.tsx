import Link from "next/link";

export default function productlayout(){
    return(
        <nav>
            <ul>
                <li>
                    <Link href={"/"}>Home</Link>

                </li>
                <li>
                    <Link href={"/navbar"}>Navbar</Link>
                </li>

                <li>
                    <Link href={"/contents"}>contents</Link>
                </li>
                <li>
                    <Link href={"/product"}>product</Link>
                </li>
                <li>
                    <Link href={"/cart"}>cart</Link>
                </li>
            </ul>

        </nav>
    )
}