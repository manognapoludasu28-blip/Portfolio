import { ExternalLink, FileDown } from 'lucide-react'
import Button from '../ui/Button'
import { resume } from '../data/siteData'

/**
 * Opens the resume PDF in a new browser tab (view + native download controls).
 * File must live at public/resume.pdf for Vite/Vercel static serving.
 */
export const ResumeViewButton = ({
  variant = 'soft',
  size = 'md',
  className,
  showIcon = true,
  label = 'View Resume',
  ...props
}) => (
  <Button
    as="a"
    href={resume.fileUrl}
    target="_blank"
    rel="noopener noreferrer"
    variant={variant}
    size={size}
    className={className}
    {...props}
  >
    {showIcon && <ExternalLink size={size === 'sm' ? 14 : 16} />}
    {label}
  </Button>
)

/** Triggers a direct file download with a stable filename */
export const ResumeDownloadButton = ({
  variant = 'primary',
  size = 'md',
  className,
  label = resume.downloadLabel,
  ...props
}) => (
  <Button
    as="a"
    href={resume.fileUrl}
    download={resume.fileName}
    variant={variant}
    size={size}
    className={className}
    {...props}
  >
    <FileDown size={size === 'sm' ? 14 : 16} />
    {label}
  </Button>
)
