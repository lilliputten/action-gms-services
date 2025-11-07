import { TDataItem } from '@/datasets/types';

export function DownloadTextFile({ header, data }: { header: string; data: Array<TDataItem> }) {
  const handleDownload = () => {
    let fileContent = '';
    data
      .filter((item: TDataItem) => {
        return item.isActive === true;
      })
      .forEach((item: TDataItem, key: number) => {
        if (key !== 0) fileContent += '\n\n\n\n';
        fileContent += item.strings.join('\n');
      });

    if (fileContent.length < 1) {
      return false;
    }
    const fileName = header + '.txt';
    // Создаем Blob объект с текстом
    const blob = new Blob([fileContent], { type: 'text/plain' });
    // Создаем URL для Blob объекта
    const url = URL.createObjectURL(blob);
    // Создаем временный ссылочный элемент
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;

    console.log('[DownloadTextFile]', {
      fileContent,
      fileName,
      blob,
      url,
      link,
    });
    debugger;

    // Добавляем элемент в DOM (необходимо для Firefox)
    document.body.appendChild(link);
    // Программно кликаем по ссылке
    link.click();
    // Удаляем элемент из DOM
    document.body.removeChild(link);
    // Освобождаем URL (очистка памяти)
    URL.revokeObjectURL(url);
  };

  return (
    <button className="downloadButton" onClick={handleDownload}>
      Получить чек-листы
    </button>
  );
}
