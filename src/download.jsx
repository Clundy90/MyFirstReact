/**
 * Utility to download a GIF by converting it to a Blob
 * This bypasses CORS issues that usually stop a standard 'download' link
 */
export const download = async (url, title) => {
  try {
    const response = await fetch(url);
    const blob = await response.blob();
    const urlBlob = window.URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = urlBlob;
    link.download = `${title || "party-gif"}.gif`;

    document.body.appendChild(link);
    link.click();

    // Cleanup
    document.body.removeChild(link);
    window.URL.revokeObjectURL(urlBlob);
  } catch (error) {
    console.error("Download failed:", error);
    alert("Could not download the GIF. The party must go on!");
  }
};
