import { Editor } from "@tinymce/tinymce-react";
import { memo } from "react";

interface WysiwygEditorProps {
  value?: string;
  onChange: (html: string) => void;
}

const WysiwygEditorComponent: React.FC<WysiwygEditorProps> = ({
  value,
  onChange,
}) => {
  return (
    <Editor
      licenseKey="gpl"
      tinymceScriptSrc="/tinymce/tinymce.min.js"
      value={value}
      onEditorChange={onChange}
      init={{
        width: "100%",
        height: 540,
        plugins:
          "searchreplace autolink directionality visualblocks visualchars image link media codesample table charmap pagebreak nonbreaking anchor insertdatetime advlist lists wordcount help charmap emoticons autosave codesample",
        toolbar:
          "undo redo | blocks fontfamily fontsize | bold italic underline strikethrough codesample | link image media table | align lineheight | numlist bullist indent outdent | emoticons charmap | removeformat",
      }}
    />
  );
};

const WysiwygEditor = memo(WysiwygEditorComponent);

export default WysiwygEditor;
