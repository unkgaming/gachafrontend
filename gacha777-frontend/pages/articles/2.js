import React from "react";
import ArticleTemplate from "@/components/ArticleTemplate";
import Layout from "@/components/Layout";

export default function Article1() {
  return (
    
      <ArticleTemplate
        title="Journey Through the Unknown"
        author="Sarah Lim"
        date="October 9, 2025"
        image="/book-cover.png"
        summary="A mysterious adventure unfolds..."
        content={`The night was still when the first light pierced through the fog...`}
      />
    
  );
}
