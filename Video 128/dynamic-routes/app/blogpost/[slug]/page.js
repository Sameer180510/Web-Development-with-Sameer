export default async function Page({ params }) {
    // Fetch your blog post by its slug
    const { slug } = await params

    // throw new Error("Error hai lala")

    let languages = ["Python", "Java", "C", "C++", "C#", "Javascript"]

    if (languages.includes(slug)) {
        return <div>My Post: {slug}</div>
    } else {
        return <div>Post not found</div>
    }
    return <div>My Post: {slug}</div>
}