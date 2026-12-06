import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { Icon } from "./Icon";
import { EIconNames } from "@/src/lib/icons";

interface IProps {
  title: string;
  count: string | number;
  subcount: number;
  icon: EIconNames;
}

export async function DashboardCard({ title, count, subcount, icon }: IProps) {
  return (
    <>
      <Box
        sx={{
          border: "1px solid #E9EEF5",
          borderRadius: "16px",
          backgroundColor: "#FFFFFF",
          boxSizing: "border-box",
          padding: "20px",
          width: "calc(100% - 84px)",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <Box>
          <Typography variant="body1">{title}</Typography>
          <Typography
            variant="h2"
            sx={{
              color: "#0F172A",
              marginTop: "10px",
              fontWeight: "800",
              fontSize: "32px",
            }}
          >
            {count}
          </Typography>
          <Typography variant="body2" sx={{ marginTop: "10px" }}>
            {subcount} за месяц
          </Typography>
        </Box>
        <Icon name={icon} />
      </Box>
    </>
  );
}
