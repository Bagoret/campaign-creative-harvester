import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Check, Loader } from "lucide-react";

interface PreviewProps {
  files: File[];
  campaignIds: string[];
}

export const Preview = ({ files, campaignIds }: PreviewProps) => {
  const [uploading, setUploading] = useState(false);
  const [completed, setCompleted] = useState(false);

  const handleUpload = async () => {
    setUploading(true);
    // Simulate upload process
    await new Promise(resolve => setTimeout(resolve, 2000));
    setCompleted(true);
    setUploading(false);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {files.map((file, index) => (
          <div key={index} className="space-y-2">
            <img
              src={URL.createObjectURL(file)}
              alt={file.name}
              className="w-full h-32 object-cover rounded-lg"
            />
            <p className="text-sm text-gray-600 truncate">{file.name}</p>
          </div>
        ))}
      </div>

      <div className="border-t pt-4">
        <h3 className="font-medium mb-2">Selected Campaigns</h3>
        <ul className="space-y-1">
          {campaignIds.map((id) => (
            <li key={id} className="text-sm text-gray-600">
              Campaign {id}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex justify-end">
        <Button
          onClick={handleUpload}
          disabled={uploading || completed}
          className="min-w-[120px]"
        >
          {uploading ? (
            <>
              <Loader className="animate-spin" />
              <span>Uploading...</span>
            </>
          ) : completed ? (
            <>
              <Check />
              <span>Uploaded</span>
            </>
          ) : (
            "Upload"
          )}
        </Button>
      </div>
    </div>
  );
};