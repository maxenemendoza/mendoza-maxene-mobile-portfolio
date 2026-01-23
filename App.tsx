import { StatusBar } from "expo-status-bar";
import React, { useState } from "react";
import {
  FlatList,
  Image,
  Linking,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import styles from "./src/app-styles";

export default function App() {
  const [isDark, setIsDark] = useState(false);

  const theme = {
    bg: isDark ? "#1c1a20" : "#fff5f7",
    card: isDark ? "#2a262f" : "#ffffff",
    text: isDark ? "#f0c0d1" : "#3b0d2d",
    subtext: isDark ? "#caa3b7" : "#7b2943",
    border: isDark ? "#3f2a3f" : "#f0b6c1",
    accent: isDark ? "#ff69b4" : "#e91e63",
    secondary: isDark ? "#d291bc" : "#ff8abf",
    headerBg: isDark ? "#2c2433" : "#ffc1d9",
  };

  const skills = [
    "React",
    "React Native",
    "Node.js",
    "JavaScript",
    "TypeScript",
    "Python",
    "C++",
    "SQL",
    "Figma",
    "Arduino",
    "GitHub",
  ];

  const projects = [
    {
      id: "1",
      name: "Sexuality and Gender Alliance (SAGA)",
      description:
        "A web-based advocacy campaign for members and allies of the LGBTQ+ community in the Philippines.",
      image:
        "https://res.cloudinary.com/de6drz7am/image/upload/v1769171047/pride-flag_mr3zpq.png",
    },
    {
      id: "2",
      name: "Let's Budget!",
      description:
        "A UI/UX design of a financial management mobile application with budgeting and spending advice for students.",
      image:
        "https://res.cloudinary.com/de6drz7am/image/upload/v1769171040/lets-budget_v6usg6.jpg",
    },
    {
      id: "3",
      name: "The Healthy Lasallian",
      description:
        "A web-based market place for healthier meal options for Lasallians.",
      image:
        "https://res.cloudinary.com/de6drz7am/image/upload/v1769171040/healthy-lasallian_lw4pbu.jpg",
    },
    {
      id: "4",
      name: "Medisys",
      description:
        "A web-based hospital management system for doctors, patients, and admins.",
      image:
        "https://res.cloudinary.com/de6drz7am/image/upload/v1769171553/Screenshot_2026-01-23_203213_wwjzgp.png",
    },
  ];

  const renderProject = ({ item }: any) => (
    <View
      style={[
        styles.projectCard,
        { backgroundColor: theme.card, borderColor: theme.border },
      ]}
    >
      <Image
        source={{ uri: item.image }}
        style={styles.projectImage}
        resizeMode="cover"
      />

      <Text style={[styles.projectName, { color: theme.text }]}>
        {item.name}
      </Text>
      <Text style={[styles.projectDesc, { color: theme.subtext }]}>
        {item.description}
      </Text>
    </View>
  );

  const openLink = (url: string) => {
    Linking.openURL(url);
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
        <StatusBar style={isDark ? "light" : "dark"} />

        <View
          style={[
            styles.header,
            {
              backgroundColor: theme.headerBg,
              borderBottomColor: theme.border,
            },
          ]}
        >
          <Text style={[styles.headerTitle, { color: theme.text }]}>
            My Portfolio
          </Text>
          <TouchableOpacity
            style={[styles.themeToggle, { backgroundColor: theme.card }]}
            onPress={() => setIsDark(!isDark)}
          >
            <Text style={{ fontSize: 20 }}>{isDark ? "☀️" : "🌙"}</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.scrollView}>
          <View style={styles.profileSection}>
            <View
              style={[
                styles.profileImageContainer,
                {
                  borderWidth: 2,
                  borderColor: theme.border,
                  borderRadius: 80, // half of image width/height
                  padding: 4, // space between border and image
                },
              ]}
            >
              <Image
                source={{
                  uri: "https://res.cloudinary.com/de6drz7am/image/upload/v1769166413/MENDOZA_JPCS_1x1_zyonwc.png",
                }}
                style={styles.profileImage}
              />
            </View>

            <Text style={[styles.name, { color: theme.text }]}>
              Maxene Sofia Mendoza
            </Text>
            <Text style={[styles.title, { color: theme.subtext }]}>
              Computer Science Student
            </Text>
          </View>

          <View style={[styles.section, { backgroundColor: theme.card }]}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              About Me
            </Text>
            <Text style={[styles.bio, { color: theme.subtext }]}>
              I am a 3rd year Computer Science student at De La Salle Lipa,
              currently serving as Executive Secretary of the Junior Philippine
              Computer Society - De La Salle Lipa (JPCS-DLSL) Chapter and having
              held the same role last year for the Samahan ng Lasalyanong
              Retratista (SLR).
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              Skills
            </Text>
            <View style={styles.skillsContainer}>
              {skills.map((skill, index) => (
                <View
                  key={index}
                  style={[
                    styles.skillChip,
                    { backgroundColor: theme.card, borderColor: theme.border },
                  ]}
                >
                  <Text style={[styles.skillText, { color: theme.text }]}>
                    {skill}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              Projects
            </Text>
            <FlatList
              data={projects}
              renderItem={renderProject}
              keyExtractor={(item) => item.id}
            />
          </View>

          <View style={[styles.section, { backgroundColor: theme.card }]}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              Contact Me
            </Text>

            <TouchableOpacity
              style={styles.contactItem}
              onPress={() =>
                openLink("mailto:maxene_sofia_mendoza@dlsl.edu.ph")
              }
            >
              <Text style={styles.contactIcon}>📧</Text>
              <Text style={[styles.contactText, { color: theme.text }]}>
                Email
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.contactItem}
              onPress={() => openLink("https://github.com/maxenemendoza")}
            >
              <Text style={styles.contactIcon}>💻</Text>
              <Text style={[styles.contactText, { color: theme.text }]}>
                GitHub
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.contactItem}
              onPress={() =>
                openLink("https://www.linkedin.com/in/maxenemendoza/")
              }
            >
              <Text style={styles.contactIcon}>💼</Text>
              <Text style={[styles.contactText, { color: theme.text }]}>
                LinkedIn
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.contactItem}
              onPress={() =>
                openLink("https://www.facebook.com/maxenesofia.mendoza")
              }
            >
              <Text style={styles.contactIcon}>💙</Text>
              <Text style={[styles.contactText, { color: theme.text }]}>
                Facebook
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
