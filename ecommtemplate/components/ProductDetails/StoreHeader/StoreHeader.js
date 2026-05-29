// "use client";

// import { Box, Avatar, Typography, Button } from "@mui/material";
// import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
// import StarIcon from "@mui/icons-material/Star";
// import StoreIcon from "@mui/icons-material/Store";

// import styles from "./storeHeaderStyles";

// export default function StoreHeader() {
//   return (
//     <Box sx={styles.container}>
//       <Box sx={styles.row}>
//         <Avatar src="/images/img3.avif" sx={styles.avatar} />

//         <Box sx={styles.content}>
//           {/* Name + Chat */}
//           <Box sx={styles.nameRow}>
//             <Typography sx={styles.storeName}>
//               FuzzyFriendsS S
//             </Typography>

//             <Typography>|</Typography>

//             <ChatBubbleOutlineIcon sx={{ fontSize: 16 }} />

//             <Typography sx={styles.chatText}>
//               Chat
//             </Typography>
//           </Box>

//           {/* Stats */}
//           <Box sx={styles.statsRow}>
//             <Typography>
//               <b>60</b> Followers
//             </Typography>

//             <Typography>|</Typography>

//             <Typography>
//               <b>60K+</b> Sold
//             </Typography>

//             <Typography>|</Typography>

//             <Box display="flex" alignItems="center" gap={0.5}>
//               <Typography>4.9</Typography>
//               <StarIcon sx={{ fontSize: 16 }} />
//             </Box>
//           </Box>

//           {/* Buttons */}
//           <Box sx={styles.buttonRow}>
//             <Button sx={styles.followBtn}>Follow</Button>

//             <Button sx={styles.itemsBtn}>
//               All items (14)
//             </Button>
//           </Box>

//           {/* Join */}
//           <Box sx={styles.joinRow}>
//             <StoreIcon sx={{ fontSize: 18, color: "green" }} />

//             <Typography>
//               Store joined Temu 1 year ago
//             </Typography>
//           </Box>
//         </Box>
//       </Box>
//     </Box>
//   );
// }

