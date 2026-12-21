import React from 'react';
import Link from 'next/link';

export default function Page() {
    return (
        <>
            <div>Services Page</div>

            <Link href="/services/cources">
                Courses Page
            </Link>
        </>
    );
}

