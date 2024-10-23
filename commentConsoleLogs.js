const fs = require("fs");
const path = require("path");

// Function to recursively get all .ts files from a directory
function getFiles(dir, files_) {
  files_ = files_ || [];
  const files = fs.readdirSync(dir);

  files.forEach((file) => {
    const name = path.join(dir, file);
    if (fs.statSync(name).isDirectory()) {
      getFiles(name, files_);
    } else if (file.endsWith(".ts")) {
      files_.push(name);
    }
  });

  return files_;
}

// Function to comment out console.log lines
function commentConsoleLogs(filePath) {
  const fileContent = fs.readFileSync(filePath, "utf-8");

  // Regular expression to match console.log lines
  const updatedContent = fileContent.replace(
    /(console\.log\(.*?\);?)/g,
    (match) => `// ${match}`,
  );

  fs.writeFileSync(filePath, updatedContent, "utf-8");
  console.log(`Commented console.log in: ${filePath}`);
}

// Main function to run the script
function run() {
  const angularSrcPath = path.join(__dirname, "src"); // assuming src is the root folder for Angular files
  const tsFiles = getFiles(angularSrcPath);

  tsFiles.forEach((filePath) => {
    commentConsoleLogs(filePath);
  });

  console.log("All console.log statements have been commented out.");
}

run();
