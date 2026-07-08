// import React from "react";
// import { Image, StyleSheet, Text, View } from "react-native";

// const LoginHeader: React.FC = () => {
//   return (
//     <View style={styles.container}>
//       <View style={styles.logoContainer}>
//         <Image
//           source={require("@/assets/images/logo.png")}
//           style={styles.logo}
//           resizeMode="contain"
//         />
//       </View>

//       <Text style={styles.appName}>
//         Xtracover Warehouse
//       </Text>

//       <Text style={styles.title}>
//         Welcome Back 👋
//       </Text>

//       <Text style={styles.subtitle}>
//         Sign in to continue managing your warehouse.
//       </Text>
//     </View>
//   );
// };

// export default LoginHeader;

// const styles = StyleSheet.create({
//   container: {
//     alignItems: "center",
//     marginBottom: 40,
//   },

//   logoContainer: {
//     width: 90,
//     height: 90,
//     borderRadius: 45,
//     justifyContent: "center",
//     alignItems: "center",
//     backgroundColor: "#EFF6FF",
//     marginBottom: 20,

//     shadowColor: "#000",
//     shadowOpacity: 0.08,
//     shadowRadius: 10,
//     shadowOffset: {
//       width: 0,
//       height: 4,
//     },

//     elevation: 4,
//   },

//   logo: {
//     width: 60,
//     height: 60,
//   },

//   appName: {
//     fontSize: 18,
//     fontWeight: "700",
//     color: "#2563EB",
//     marginBottom: 24,
//   },

//   title: {
//     fontSize: 30,
//     fontWeight: "700",
//     color: "#111827",
//     marginBottom: 8,
//   },

//   subtitle: {
//     fontSize: 15,
//     color: "#6B7280",
//     textAlign: "center",
//     lineHeight: 22,
//     paddingHorizontal: 25,
//   },
// });





import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";

const LoginHeader: React.FC = () => {
  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        {/* FIX: Replaced the '@/' alias with a standard relative path */}
        <Image
          source={require("@/assets/images/logo.svg")}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      <Text style={styles.appName}>
        Xtracover Warehouse
      </Text>

      <Text style={styles.title}>
        Welcome Back 👋
      </Text>

      <Text style={styles.subtitle}>
        Sign in to continue managing your warehouse.
      </Text>
    </View>
  );
};

export default LoginHeader;

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginBottom: 40,
  },
  logoContainer: {
    width: 90,
    height: 90,
    borderRadius: 45,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#EFF6FF",
    marginBottom: 20,
    // iOS shadow properties
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    // Android elevation shadow
    elevation: 4,
  },
  logo: {
    width: 60,
    height: 60,
  },
  appName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2563EB",
    marginBottom: 24,
  },
  title: {
    fontSize: 30,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: "#6B7280",
    textAlign: "center",
    lineHeight: 22,
    paddingHorizontal: 25,
  },
});