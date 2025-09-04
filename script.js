document.addEventListener("DOMContentLoaded", () => {
  const downloadButtonTop = document.getElementById("download-resume")
  const downloadButtonBottom = document.getElementById("download-resume-bottom")

  const handleDownload = () => {
    const link = document.createElement("a")
    link.href = "resume.txt" // Path to the resume file
    link.download = "Vaibhav_Yadav_Resume.txt" // Suggested file name for download
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  if (downloadButtonTop) {
    downloadButtonTop.addEventListener("click", handleDownload)
  }
  if (downloadButtonBottom) {
    downloadButtonBottom.addEventListener("click", handleDownload)
  }
})
