export default async function Page({ params }) {
    // Fetch your blog post by its slug
    const { val } = await params

    console.log(val)
    return <div>I am about page check console</div>
}

