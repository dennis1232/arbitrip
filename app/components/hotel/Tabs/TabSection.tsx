import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import { sanitizeHotelHtml } from "@/lib/sanitize-hotel-html";

export default function TabSection({
  title,
  content,
}: {
  title: string;
  content?: string;
}) {
  if (!content?.trim()) return null;

  const safeHtml = sanitizeHotelHtml(content);
  if (!safeHtml.trim()) return null;

  return (
    <Box sx={{ mb: 3 }}>
      <Typography variant="subtitle1" fontWeight={700} gutterBottom>
        {title}
      </Typography>
      <Divider sx={{ mb: 1.5 }} />
      <Box
        sx={{ fontSize: 14, lineHeight: 1.8, color: "text.secondary", "& ul": { pl: 2 }, "& li": { mb: 0.5 } }}
        dangerouslySetInnerHTML={{ __html: safeHtml }}
      />
    </Box>
  );
}
