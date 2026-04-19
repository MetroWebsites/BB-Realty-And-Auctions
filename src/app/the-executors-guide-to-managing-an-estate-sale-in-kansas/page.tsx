import type { Metadata } from "next";
import ArticlePage from "@/components/ArticlePage";

export const metadata: Metadata = {
  title: "The Executor's Guide to Managing an Estate Sale in Kansas | BB Realty & Auctions",
  description: "A practical guide for executors managing estate sales in Kansas. BB Realty & Auctions explains the executor's responsibilities, timeline, and how professional help makes the process easier.",
  alternates: { canonical: "https://busybeever.com/the-executors-guide-to-managing-an-estate-sale-in-kansas/" },
};

export default function Page() {
  return (
    <ArticlePage
      title="The Executor's Guide to Managing an Estate Sale in Kansas"
      slug="the-executors-guide-to-managing-an-estate-sale-in-kansas"
      intro="Being named executor of an estate is an honor — and a significant responsibility. When the estate includes personal property that needs to be liquidated, the process can feel complex. This guide helps Kansas executors understand their role and options."
      sections={[
        { heading: "The Executor's Responsibilities Regarding Personal Property", content: "As executor, you are responsible for inventorying estate assets, having items appraised as needed, making decisions about disposition of property, and distributing proceeds according to the will. Personal property liquidation is typically one component of the broader estate settlement process." },
        { heading: "Working With Beneficiaries", content: "Before liquidating estate property, confirm that all beneficiaries have had the opportunity to claim items of sentimental or personal value. Document what is kept by each beneficiary and what is to be sold. Transparency with all parties prevents conflicts later." },
        { heading: "Why Professional Appraisal Matters for Executors", content: "As executor, you have a fiduciary duty to get fair value for estate assets. Professional appraisals — particularly for antiques, jewelry, coins, art, and vehicles — protect you legally by demonstrating that you pursued market-rate results." },
        { heading: "How an Auction Company Simplifies the Process", content: "An experienced estate auction company handles the entire liquidation process: appraisal, cataloging, marketing, conducting the sale, processing payments, and issuing a detailed settlement report. This documentation is valuable for estate accounting and beneficiary records." },
        { heading: "Kansas-Specific Considerations", content: "Kansas probate law governs how estate assets are handled when there's a will or when the estate goes through the court process. Consult with your probate attorney regarding any court approvals required before liquidating estate property. Our team works regularly with executors and attorneys and is familiar with the documentation requirements." }
      ]}
      relatedLinks={[
        { label: "Estate Sales Services", href: "/our-services/estate-sales" },
        { label: "Estate Valuation", href: "/our-services/estate-sales/estate-valuation" },
        { label: "Contact Us", href: "/contact-us" }
      ]}
    />
  );
}
