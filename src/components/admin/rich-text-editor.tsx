"use client";

import { useEffect, useRef } from "react";
import { Bold, Italic, List, ListOrdered, Underline } from "lucide-react";
import { Button } from "@/components/ui/button";
import { sanitizeRichText } from "@/lib/rich-text";

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  placeholder: string;
  minHeight?: string;
}

const toolbarItems = [
  { command: "bold", label: "Bold", icon: Bold },
  { command: "italic", label: "Italic", icon: Italic },
  { command: "underline", label: "Underline", icon: Underline },
  { command: "insertUnorderedList", label: "Bulleted list", icon: List },
  { command: "insertOrderedList", label: "Numbered list", icon: ListOrdered },
];

export function RichTextEditor({
  value,
  onChange,
  onBlur,
  placeholder,
  minHeight = "min-h-[150px]",
}: RichTextEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const selectionRef = useRef<Range | null>(null);

  useEffect(() => {
    if (editorRef.current && document.activeElement !== editorRef.current) {
      editorRef.current.innerHTML = sanitizeRichText(value || "");
    }
  }, [value]);

  const updateValue = () => {
    if (editorRef.current) {
      onChange(sanitizeRichText(editorRef.current.innerHTML));
    }
  };

  const saveSelection = () => {
    const editor = editorRef.current;
    const selection = window.getSelection();

    if (
      editor &&
      selection?.rangeCount &&
      editor.contains(selection.anchorNode)
    ) {
      selectionRef.current = selection.getRangeAt(0).cloneRange();
    }
  };

  const restoreSelection = () => {
    const selection = window.getSelection();
    const range = selectionRef.current;

    if (selection && range && editorRef.current?.contains(range.commonAncestorContainer)) {
      selection.removeAllRanges();
      selection.addRange(range);
    }
  };

  return (
    <div className="overflow-hidden rounded-md border border-input">
      <div className="flex flex-wrap gap-1 border-b bg-muted/30 p-1">
        {toolbarItems.map(({ command, label, icon: Icon }) => (
          <Button
            key={command}
            type="button"
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            aria-label={label}
            title={label}
            onMouseDown={(event) => {
              saveSelection();
              event.preventDefault();
            }}
            onClick={() => {
              editorRef.current?.focus();
              restoreSelection();
              document.execCommand(command, false);
              updateValue();
              saveSelection();
            }}
          >
            <Icon className="h-4 w-4" />
          </Button>
        ))}
      </div>
      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        role="textbox"
        aria-multiline="true"
        aria-label={placeholder}
        data-placeholder={placeholder}
        className={`rich-text-editor ${minHeight} whitespace-pre-wrap p-3 text-sm outline-none empty:before:text-muted-foreground empty:before:content-[attr(data-placeholder)]`}
        onInput={updateValue}
        onKeyUp={saveSelection}
        onMouseUp={saveSelection}
        onBlur={onBlur}
      />
    </div>
  );
}
