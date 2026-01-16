import React, { useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Card,
  Checkbox,
  FormControlLabel,
  IconButton,
  InputAdornment,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setAuth } from "../../store/auth/authSlice";
import { request } from "../../services/request";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    try {
      const response = await request({
        method: "post",
        url: "",
        data: {
          UserName: userName,
          Password: password,
          RememberMe: rememberMe,
        },
      });

      const { token, user } = response.data;
      dispatch(setAuth({ token, user }));
      localStorage.setItem("authToken", token);
      navigate("/");
    } catch (error) {
      console.error("Login failed", error);
    }
  };

  const handlesignup = () => navigate("/signup");

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "#656565",
      }}
    >
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "7fr 5fr" },
          gap: 4,
          maxWidth: "1200px",
          width: "100%",
          px: 4,
        }}
      >
       
        <Box
          textAlign="left"
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "left",
            gap: 1.5,
            mt: 6,
          }}
        >
          <img src="/logo.png" alt="Loading..." style={{ maxWidth: 180 }} />
          <Typography variant="h2" color="primary" fontWeight="bold">
            PERA 360
          </Typography>
          <Typography variant="h5" color="primary">
            Punjab Enforcement & Regulatory Authority
          </Typography>
        </Box>

        {/* RIGHT SIDE */}
        <Card
          sx={{
            borderRadius: "26px",
            p: 4,
            display: "flex",
            flexDirection: "column",
            gap: 1,
            bgcolor: "secondary.main",
            color: "secondary.contrastText",
          }}
        >
          <Typography variant="h5" textAlign="left" color="white">
            Sign In
          </Typography>

          <Typography variant="body1" sx={{ color: "white" }}>
            Username
          </Typography>
          <TextField
            fullWidth
            placeholder="35013-8901311-7"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            sx={{ bgcolor: "white" }}
          />

          <Typography variant="body1" sx={{ color: "white" }}>
            Password
          </Typography>
          <TextField
            fullWidth
            type={showPassword ? "text" : "password"}
            placeholder="Password@123"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            sx={{ bgcolor: "white" }}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowPassword(!showPassword)}
                    edge="end"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <FormControlLabel
            control={
              <Checkbox
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              //   sx={{ color: "white" }}
              />
            }
            label={<Typography sx={{ color: "white" }}>Remember Me</Typography>}
          />

          <Button
            variant="contained"
            color="primary"
            onClick={handleLogin}
            fullWidth
            sx={{ borderRadius: "20px", fontSize: "18px" }}
          >
            Go to Dashboard
          </Button>

          <Typography variant="body1" textAlign="center">
            I don’t Have An Account –{" "}
            <Box
              component="span"
              sx={{
                cursor: "pointer",
                fontWeight: "bold",
                "&:hover": { color: "text.primary", textDecoration: "underline" },
              }}
              onClick={handlesignup}
            >
              Sign Up
            </Box>
          </Typography>
        </Card>
      </Box>
    </Box>
  );
};

export default Login;
