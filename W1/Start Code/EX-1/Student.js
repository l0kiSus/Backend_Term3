import fs from "fs/promises";

const filePath = "./hello.txt";

async function handlefile() {
    try {
        await fs.writeFile(filePath, "Hello, Node.js beginner! I am a studen from CADT!!!!");

        const content  = await fs.readFile(filePath, "utf8");

        console.log("File content:", content);
    } catch (error) {
        console.error("Error:", error);
    }
}

handlefile();