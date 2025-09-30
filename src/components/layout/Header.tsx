import React from "react";
import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Button,
  Box,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import { Menu as MenuIcon, ExitToApp as LogoutIcon } from "@mui/icons-material";
import { useAuth } from "../../context/AuthContext";
import { useTranslation } from "react-i18next";

interface HeaderProps {
  onMenuClick?: () => void;
  showMenuButton?: boolean;
}

const Header: React.FC<HeaderProps> = ({
  onMenuClick,
  showMenuButton = false,
}) => {
  const { isAuthenticated, logout, user } = useAuth();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const { t, i18n } = useTranslation();

  return (
    <AppBar
      position="fixed"
      sx={{
        zIndex: (theme) => theme.zIndex.drawer + 1,
        ml: { md: showMenuButton && !isMobile && i18n.dir() !== 'rtl' ? "240px" : 0 },
        mr: { md: showMenuButton && !isMobile && i18n.dir() === 'rtl' ? "240px" : 0 },
        width: showMenuButton && !isMobile ? "calc(100% - 240px)" : "100%",
      }}
    >
      <Toolbar>
        {showMenuButton && isMobile && (
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={onMenuClick}
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
        )}

        <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1 }}>
          {isAuthenticated ? t("dashboard.title") : t("common.appName")}
        </Typography>

        {isAuthenticated && (
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Typography variant="body2">
              {t("dashboard.welcome")}, {user?.name}
            </Typography>
            <Button
              color="inherit"
              startIcon={<LogoutIcon />}
              onClick={logout}
              size="small"
            >
              {t("home.logoutButton")}
            </Button>
            <Box>
              <Button
                size="small"
                color="inherit"
                onClick={() => i18n.changeLanguage('en')}
                disabled={i18n.language === 'en'}
              >
                EN
              </Button>
              <Button
                size="small"
                color="inherit"
                onClick={() => i18n.changeLanguage('ar')}
                disabled={i18n.language === 'ar'}
              >
                AR
              </Button>
            </Box>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Header;
