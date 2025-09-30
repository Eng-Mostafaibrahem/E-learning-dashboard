import React from "react";
import Slider from "react-slick";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box,
  useTheme,
  IconButton,
} from "@mui/material";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

interface Announcement {
  _id: string;
  title: string;
  content: string;
  image?: string;
}

interface AnnouncementsSliderProps {
  announcements: Announcement[];
}

const AnnouncementsSlider: React.FC<AnnouncementsSliderProps> = ({
  announcements,
}) => {
  const theme = useTheme();

  const PrevArrow = (props: any) => {
    const { onClick } = props;
    return (
      <IconButton
        onClick={onClick}
        sx={{
          position: "absolute",
          top: "50%",
          left: 1,
          transform: "translateY(-50%)",
          zIndex: 2,
          color: "white",
          backgroundColor: "rgba(0, 0, 0, 0.3)",
          "&:hover": {
            backgroundColor: "rgba(0, 0, 0, 0.5)",
          },
        }}
      >
        <ArrowBackIosNewIcon fontSize="small" />
      </IconButton>
    );
  };

  const NextArrow = (props: any) => {
    const { onClick } = props;
    return (
      <IconButton
        onClick={onClick}
        sx={{
          position: "absolute",
          top: "50%",
          right: 1,
          transform: "translateY(-50%)",
          zIndex: 2,
          color: "white",
          backgroundColor: "rgba(0, 0, 0, 0.3)",
          "&:hover": {
            backgroundColor: "rgba(0, 0, 0, 0.5)",
          },
        }}
      >
        <ArrowForwardIosIcon fontSize="small" />
      </IconButton>
    );
  };

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    arrows: true,
    rtl: theme.direction === "rtl",
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      {
        breakpoint: theme.breakpoints.values.lg, // Large screens
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: theme.breakpoints.values.md, // Medium screens
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
    ],
  };

  if (!announcements || announcements.length === 0) {
    return null;
  }

  return (
    <Box
      sx={{
        mb: 4,
        ".slick-dots li button:before": {
          fontSize: "10px",
          color: "primary.main",
        },
        ".slick-slide > div": {
          margin: { xs: "0 5px", sm: "0 10px" },
        },
        ".slick-list": {
          margin: { xs: "0 -5px", sm: "0 -10px" },
        },
      }}
    >
      <Slider {...settings}>
        {announcements.map((announcement) => (
          <Box key={announcement._id}>
            <Card
              elevation={3}
              sx={{
                borderRadius: 2,
                position: "relative",
                height: { xs: 180, sm: 200, md: 220 },
              }}
            >
              <CardMedia
                component="img"
                image={announcement.image || "https://via.placeholder.com/600x200"}
                alt={announcement.title}
                sx={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
              <Box
                sx={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 50%)",
                }}
              />
              <CardContent
                sx={{
                  position: "absolute",
                  bottom: 0,
                  color: "white",
                  width: "100%",
                }}
              >
                <Typography variant="h6" component="h3" gutterBottom>
                  {announcement.title}
                </Typography>
                <Typography variant="body2">{announcement.content}</Typography>
              </CardContent>
            </Card>
          </Box>
        ))}
      </Slider>
    </Box>
  );
};

export default AnnouncementsSlider;
