fs.writeFile("sam2.txt", "Sameer is a good boy 2", () => {
    console.log("done")

    fs.readFile("sam2.txt", (error, data) => {
        // console.log(error,data)
        console.log(error, data.toString())
        //again
        fs.writeFile("sam2.txt", "Sameer is a good boy 2", () => {
            console.log("done")
            fs.readFile("sam2.txt", (error, data) => {
                // console.log(error,data)
                console.log(error, data.toString())
                //again
                fs.writeFile("sam2.txt", "Sameer is a good boy 2", () => {
                    console.log("done")
                    fs.readFile("sam2.txt", (error, data) => {
                        // console.log(error,data)
                        console.log(error, data.toString())
                        //again
                        fs.writeFile("sam2.txt", "Sameer is a good boy 2", () => {
                            console.log("done")
                            fs.readFile("sam2.txt", (error, data) => {
                                // console.log(error,data)
                                console.log(error, data.toString())
                                //again
                            })

                        })
                    })

                })

            })

        })

    })

})