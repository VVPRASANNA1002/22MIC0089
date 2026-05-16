import axios from "axios";

const LOG_API = "http://4.224.186.213/evaluation-service/logs";

let authToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJsYWtzaG1pLnByYXNhbm5hMjAyMkB2aXRzdHVkZW50LmFjLmluIiwiZXhwIjoxNzc4OTI4NzI4LCJpYXQiOjE3Nzg5Mjc4MjgsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiJlZDU1MWRkYy1mM2MyLTQ4ZTUtYTI1Mi1hMTExZjE2ZjdiNWIiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJjaGludGhhbGEgbGFrc2htaSBwcmFzYW5uYSIsInN1YiI6IjgzZDMyOTE2LTg5MTUtNGQyMS1iNmFkLWJmM2FiY2FhZDA5ZSJ9LCJlbWFpbCI6Imxha3NobWkucHJhc2FubmEyMDIyQHZpdHN0dWRlbnQuYWMuaW4iLCJuYW1lIjoiY2hpbnRoYWxhIGxha3NobWkgcHJhc2FubmEiLCJyb2xsTm8iOiIyMm1pYzAwODkiLCJhY2Nlc3NDb2RlIjoiU2ZGdVdnIiwiY2xpZW50SUQiOiI4M2QzMjkxNi04OTE1LTRkMjEtYjZhZC1iZjNhYmNhYWQwOWUiLCJjbGllbnRTZWNyZXQiOiJhWWZBSmdYSFlNZm5KRUZWIn0.0o_rvAKAPE20Bd00aM3mcV49vCGVAvoM_C1PaLcKkMo";

export const setAuthToken = (token) => {
  authToken = token;
};

export const Log = async (stack, level, pkg, message) => {
  try {
    const response = await axios.post(
      LOG_API,
      {
        stack: stack,
        level: level,
        package: pkg,
        message: message,
      },
      {
        headers: {
          Authorization: `Bearer ${authToken}`,
          "Content-Type": "application/json",
        },
      }
    );

    console.log("Log created:", response.data);
  } catch (error) {
    console.error("Logging failed:", error.message);
  }
};