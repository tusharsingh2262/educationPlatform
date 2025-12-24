import { FileText, Download } from 'lucide-react'

interface Document {
  id: string
  filename: string
  storage_url: string
  mime: string
}

interface DocumentViewerProps {
  document: Document
}

export default function DocumentViewer({ document }: DocumentViewerProps) {
  const handleDownload = () => {
    window.open(document.storage_url, '_blank')
  }

  const isPDF = document.mime === 'application/pdf'

  return (
    <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all duration-200">
      <div className="flex items-center space-x-3 flex-1 min-w-0">
        <FileText className="h-5 w-5 text-primary-600 flex-shrink-0" />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-gray-900 truncate">
            {document.filename}
          </p>
          <p className="text-xs text-gray-500">{document.mime}</p>
        </div>
      </div>
      
      <div className="flex items-center space-x-2">
        {isPDF && (
          <a
            href={document.storage_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-primary-600 hover:text-primary-700"
          >
            Preview
          </a>
        )}
        <button
          onClick={handleDownload}
          className="p-2 text-gray-600 hover:text-primary-600 transition-colors"
          title="Download"
        >
          <Download className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}

