import { memo } from "react";

const DownloadPanel = memo(function DownloadPanel({ imageSize, fileName, fileType, onFileNameChange, onFileTypeChange, onDownload }) {
  return (
    <div>
      <input
        type="text"
        placeholder="File name"
        value={fileName}
        onChange={(e) => onFileNameChange(e.target.value)}
      />
      <select value={fileType} onChange={(e) => onFileTypeChange(e.target.value)}>
        <option value="png">png</option>
        <option value="jpg">jpg</option>
      </select>
      <button onClick={onDownload}>Download {imageSize}</button>
    </div>
  );
});

export default DownloadPanel;
