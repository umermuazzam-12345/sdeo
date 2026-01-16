import { Typography } from "@mui/material";

const Text = ({ children, ...props }) => {
  return (
    <Typography fontFamily="poppins" {...props}>
      {children}
    </Typography>
  );
};

export default Text;
