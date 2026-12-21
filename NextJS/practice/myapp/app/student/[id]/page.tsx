const StudentPage = async ({ params }: {params: Promise<{ studentId: string }>}) => {

    const { studentId } = await params;

    return (
        <>
            <h1>Student Details</h1>
            <h2>Student ID: {studentId}</h2>
        </>
    );
};

export default StudentPage;
