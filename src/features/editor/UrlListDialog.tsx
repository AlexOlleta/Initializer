import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Button, Field, Modal, TextArea } from "@/components/ui";
import { parseUrlList } from "@/lib/urlList";

export function UrlListDialog({
  available,
  onClose,
  onAdd,
}: {
  available: number;
  onClose: () => void;
  onAdd: (urls: string[]) => void;
}) {
  const { t } = useTranslation();
  const [text, setText] = useState("");
  const { urls, invalid } = useMemo(() => parseUrlList(text), [text]);
  const tooMany = urls.length > available;

  const confirm = () => {
    onAdd(urls);
    onClose();
  };

  return (
    <Modal
      title={t("urlList.title")}
      onClose={onClose}
      width="max-w-xl"
      footer={
        <>
          <Button onClick={onClose}>{t("actions.cancel")}</Button>
          <Button variant="primary" disabled={urls.length === 0 || tooMany} onClick={confirm}>
            {urls.length > 0 ? `${t("urlList.add")} (${urls.length})` : t("urlList.add")}
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-3">
        <Field label={t("urlList.label")} hint={t("urlList.hint")}>
          <TextArea
            autoFocus
            rows={10}
            wrap="off"
            value={text}
            placeholder={"https://www.youtube.com\nhttps://github.com"}
            onChange={(event) => setText(event.target.value)}
          />
        </Field>
        {tooMany ? (
          <p className="text-xs text-danger">{t("urlList.tooMany", { count: available })}</p>
        ) : null}
        {invalid.length > 0 ? (
          <div className="text-xs text-warning">
            <p>{t("urlList.ignored", { count: invalid.length })}</p>
            <ul className="mt-1 max-h-24 list-inside list-disc overflow-y-auto">
              {invalid.map((line, index) => (
                <li key={index} className="truncate">
                  {line}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </Modal>
  );
}
