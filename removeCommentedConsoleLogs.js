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

// Function to remove commented-out console.log lines
function removeCommentedConsoleLogs(filePath) {
  const fileContent = fs.readFileSync(filePath, "utf-8");

  // Regular expression to match commented console.log lines
  const updatedContent = fileContent.replace(
    /\/\/\s*console\.log\(.*?\);?/g,
    "",
  );

  fs.writeFileSync(filePath, updatedContent, "utf-8");
  console.log(`Removed commented console.log in: ${filePath}`);
}

// Main function to run the script
function run() {
  const angularSrcPath = path.join(__dirname, "src"); // assuming src is the root folder for Angular files
  const tsFiles = getFiles(angularSrcPath);

  tsFiles.forEach((filePath) => {
    removeCommentedConsoleLogs(filePath);
  });

  console.log("All commented-out console.log statements have been removed.");
}

run();
