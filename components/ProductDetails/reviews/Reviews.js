"use client";

import { useState } from "react";
import { Avatar, Box, Typography, Rating, Button } from "@mui/material";

import { styles } from "./reviewStyles";
import ReviewModal from "./ReviewModal";

const reviews = [
  {
    name: "Lm***12",
    date: "Jan 29, 2026",
    rating: 5,
    text: `I’m very satisfied with this product. The quality is better than expected for the price. It arrived well packaged and in perfect condition. The design matches the pictures and it works exactly as described.

It’s easy to use, practical, and feels well made. After using it, I can say it’s definitely worth buying and I would purchase it again. Perfect if you’re looking for something affordable without sacrificing quality. Highly recommend both the product and the seller.`,
  },
  {
    name: "Christopher Lopez",
    date: "Feb 28, 2026",
    rating: 5,
    text: `This microwave food cover with steamer has turned out to be a great little addition to the kitchen. It does exactly what it's supposed to do — keeps food from splattering while reheating and helps things warm more evenly.

One of my favorite features is the handle. It makes it really easy to grab and remove without burning your fingers or fumbling around with a hot plate. Small detail, but it makes a big difference.`,
  },
  {
    name: "gr***kr",
    date: "Oct 21, 2025",
    rating: 4,
    text: `My wife really liked the first one I bought, however, it warped slightly after she ran it through the dishwasher. So I bought her this new one, exactly like the previous one. It really does help control the splatter when microwaving some items.`,
  },
  {
    name: "ms***00",
    date: "Mar 3, 2026",
    rating: 4,
    text: `simple piece. convenient and effective. good purchase.`,
  },
];

export default function Reviews() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Box sx={styles.wrapper}>
        {/* FILTER BUTTONS */}

        <Box sx={styles.tabsWrapper}>
          <Box sx={styles.tab}>Recommended</Box>
          <Box sx={styles.tab}>Most recent</Box>
          <Box sx={styles.tab}>Microwave Safe (59)</Box>
          <Box sx={styles.tab}>Works Well (97)</Box>
          <Box sx={styles.tab}>Love It (164)</Box>
        </Box>

        {/* REVIEWS */}

        {reviews.map((review, index) => (
          <Box key={index} sx={styles.reviewItem}>
            <Avatar sx={styles.avatar} />

            <Box sx={styles.reviewContent}>
              {/* NAME + DATE */}

              <Box sx={styles.nameRow}>
                <Typography fontWeight={500}>{review.name}</Typography>

                <Typography fontSize={14}>in</Typography>

                <img
                  src="https://flagcdn.com/us.svg"
                  width={16}
                  style={{ marginTop: 2 }}
                />

                <Typography sx={styles.date}>on {review.date}</Typography>
              </Box>

              {/* STARS */}

              <Rating
                value={review.rating}
                readOnly
                size="small"
                sx={{ mt: 0.5 }}
              />

              {/* REVIEW TEXT */}

              <Typography sx={styles.text}>{review.text}</Typography>
            </Box>
          </Box>
        ))}

        {/* SEE ALL REVIEWS BUTTON */}

        <Box sx={styles.center}>
          <Button
            variant="outlined"
            sx={styles.seeAllBtn}
            onClick={() => setOpen(true)}
          >
            See all reviews
          </Button>
        </Box>
      </Box>

      {/* MODAL */}

      <ReviewModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
