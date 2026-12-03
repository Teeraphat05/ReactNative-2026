import { Link } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <View style={styles.grid}>
        <Link href={"/flexbox/ex01" as any} asChild>
          <Pressable style={styles.link}>
            <Text style={styles.linkText}>Ex01</Text>
          </Pressable>
        </Link>
        <Link href={"/flexbox/ex02" as any} asChild>
          <Pressable style={styles.link}>
            <Text style={styles.linkText}>Ex02</Text>
          </Pressable>
        </Link>
        <Link href={"/flexbox/ex03" as any} asChild>
          <Pressable style={styles.link}>
            <Text style={styles.linkText}>Ex03</Text>
          </Pressable>
        </Link>
        <Link href={"/flexbox/ex04" as any} asChild>
          <Pressable style={styles.link}>
            <Text style={styles.linkText}>Ex04</Text>
          </Pressable>
        </Link>
        <Link href={"/flexbox/ex05" as any} asChild>
          <Pressable style={styles.link}>
            <Text style={styles.linkText}>Ex05</Text>
          </Pressable>
        </Link>
        <Link href={"/flexbox/ex06" as any} asChild>
          <Pressable style={styles.link}>
            <Text style={styles.linkText}>Ex06</Text>
          </Pressable>
        </Link>
        <Link href={"/flexbox/ex07" as any} asChild>
          <Pressable style={styles.link}>
            <Text style={styles.linkText}>Ex07</Text>
          </Pressable>
        </Link>
        <Link href={"/flexbox/ex08" as any} asChild>
          <Pressable style={styles.link}>
            <Text style={styles.linkText}>Ex08</Text>
          </Pressable>
        </Link>
        <Link href={"/flexbox/ex09" as any} asChild>
          <Pressable style={styles.link}>
            <Text style={styles.linkText}>Ex09</Text>
          </Pressable>
        </Link>
        <Link href={"/flexbox/ex10" as any} asChild>
          <Pressable style={styles.link}>
            <Text style={styles.linkText}>Ex10</Text>
          </Pressable>
        </Link>
        <Link href={"/flexbox/ex11" as any} asChild>
          <Pressable style={styles.link}>
            <Text style={styles.linkText}>Ex11</Text>
          </Pressable>
        </Link>
        <Link href={"/flexbox/ex12" as any} asChild>
          <Pressable style={styles.link}>
            <Text style={styles.linkText}>Ex12</Text>
          </Pressable>
        </Link>
        <Link href={"/test-components" as any} asChild>
          <Pressable style={styles.link}>
            <Text style={styles.linkText}>Test Components</Text>
          </Pressable>
        </Link>
        <Link href={"/travel" as any} asChild>
          <Pressable style={styles.link}>
            <Text style={styles.linkText}>Travel</Text>
          </Pressable>
        </Link>
        <Link href={"/resort" as any} asChild>
          <Pressable style={styles.link}>
            <Text style={styles.linkText}>Resort</Text>
          </Pressable>
        </Link>
        <Link href={"/health" as any} asChild>
          <Pressable style={styles.link}>
            <Text style={styles.linkText}>Health</Text>
          </Pressable>
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: "center", 
    alignItems: "center",
    paddingHorizontal: 20,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 12,
  },
  link: { 
    width: "28%",
    paddingVertical: 14, 
    backgroundColor: "#2196F3", 
    borderRadius: 8, 
    justifyContent: "center",
  },
  linkText: { 
    color: "#fff", 
    fontSize: 16, 
    fontWeight: "bold",
    textAlign: "center", 
  },
});