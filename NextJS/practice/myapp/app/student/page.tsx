import Link from "next/link";

const Students = () => {
    return (
        <>
            <h1>Students List</h1>

            <Link href="/students/101">Student 101</Link>
            <br />

            <Link href="/students/102">Student 102</Link>
            <br />

            <Link href="/students/103">Student 103</Link>
        </>
    );
};

export default Students;