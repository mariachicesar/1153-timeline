"use client";
import Image from "next/image";
import Timeline from "@mui/lab/Timeline";
import TimelineItem from "@mui/lab/TimelineItem";
import TimelineSeparator from "@mui/lab/TimelineSeparator";
import TimelineConnector from "@mui/lab/TimelineConnector";
import TimelineContent from "@mui/lab/TimelineContent";
import TimelineOppositeContent from "@mui/lab/TimelineOppositeContent";
import TimelineDot from "@mui/lab/TimelineDot";
import LocationPinIcon from "@mui/icons-material/LocationPin";
import ReportIcon from "@mui/icons-material/Report";
import Typography from "@mui/material/Typography";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import FreeCancellationIcon from "@mui/icons-material/FreeCancellation";
import BusinessIcon from "@mui/icons-material/Business";
import BorderColorIcon from "@mui/icons-material/BorderColor";
import PaidIcon from "@mui/icons-material/Paid";
import CallIcon from "@mui/icons-material/Call";
import EmailIcon from "@mui/icons-material/Email";
import React, { useState } from "react";
import DangerousIcon from "@mui/icons-material/Dangerous";

const mockData = {
  timeline: [
    // {
    //   time: "04/13/2023",
    //   title: "Work",
    //   description: "Proactive Work",
    //   icon: <ConstructionIcon />,
    //   color: "secondary",
    //   images: [
    //     {
    //       date: "04/13/2023",
    //       url: "https://cesarawsassets.s3.us-west-1.amazonaws.com/20230413.png",
    //       description: "Junk Removal from Common Areas",
    //     },
    //     {
    //       date: "04/23/2023",
    //       url: "https://cesarawsassets.s3.us-west-1.amazonaws.com/FenceFell.png",
    //       description:
    //         "Text btw Property Manager: Fence Fell while Marlenes Teenager was opening the gate.",
    //     },
    //     {
    //       date: "04/2023",
    //       url: "",
    //       description:
    //         "Text btw Property Manager: Explaining to Marlene that we needed to keep permises clean and address Car Port Doors due to incoming Home Insurance Inspection",
    //     },
    //   ],
    // },
    {
      time: "11/03/22",
      title: "Complaint Received",
      description:
        "Case #836443 Construction performed without permits, Change of use/occupancy without Building permit and Certificate of Occupancy, Unapproved Unit(s)",
      icon: <ReportIcon />,
      color: "error",
    },
    {
      time: "12/21/2022",
      title: "Site Visit",
      description:
        "Order Issued to Property Owner 01/24/2023 to install Carbon Monoxide Detectors 'Rompus Room' Tenant can stay",
      icon: <LocationPinIcon />,
      color: "grey",
    },
    {
      time: "03/02/2023",
      title: "Compliance Date",
      description: "",
      icon: <FreeCancellationIcon />,
      color: "info",
    },
    {
      time: "03/15/2023",
      title: "Complaint Closed",
      description: "",
      icon: <CheckCircleIcon />,
      color: "success",
      images: [
        {
          date: "03/15/2023",
          url: "https://cesarawsassets.s3.us-west-1.amazonaws.com/Screenshot_20250814-150916.png",
          description: "Text: Complaint Closed",
        },
      ],
    },
    {
      time: "04/20/2023",
      title: "New Lease Signed",
      description:
        "Property Manager Dre #01843068 signed a new lease agreement. After findings that the 'Activity Room was not illegal'.",
      icon: <BorderColorIcon />,
      color: "grey",
      images: [
        {
          date: "",
          url: "https://cesarawsassets.s3.us-west-1.amazonaws.com/Lorena+1153E+24th+St+(1).pdf",
          description: "",
        },
      ],
    },
    {
      time: "06/09/2025",
      title: "Application Submitted",
      description:
        "We went into the office and we submitted the application for the necessary permits. We informed clerk of the situation of should we include Yuleny Sandoval and Inva Gonzalez from the 'Activity Room'? Clerk checked computer and said it a 4-plex and activity room doesnt have an address. The reason we included the entire family",
      icon: <BusinessIcon />,
      color: "info",
      images: [
        {
          date: "",
          url: "https://cesarawsassets.s3.us-west-1.amazonaws.com/lahd.jpg",
          description: "LAHD Office Visit",
        },
        {
          date: "",
          url: "https://cesarawsassets.s3.us-west-1.amazonaws.com/PXL_20250609_225438714.jpg",
          description:
            "Served 1153 E24th st, on 06/09/2025. 60 Day Notice for August 8th 2025",
        },
      ],
    },
    {
      time: "06/10/2025",
      title: "Complaint Received",
      description:
        "Case #941164 & #941162 Construction performed without permits",
      icon: <ReportIcon />,
      color: "error",
    },
    {
      time: "06/14/2025",
      title: "3rd Party Requesting Docs",
      description:
        "3rd Party confirming receipt of documents to verify application was stating the truth",
      icon: <EmailIcon />,
      color: "grey",
      images: [
        {
          date: "",
          url: "https://cesarawsassets.s3.us-west-1.amazonaws.com/LAHD+CASE+NO.+60756+_+1153+EAST+24TH+STREET+LOS+ANGELES%2C+CA+90011+-+cesar.rios%40nakinc.org+-+Nu+Alpha+Kappa+Fraternity%2C+Inc.+Mail.pdf",
          description: "",
        },
      ],
    },
    {
      time: "06/16/2025",
      title: "All Tenants Signed Escrow",
      description:
        "All tenants signed Escrow agreements including Yuleny Sandoval and Inva Gonzalez. Escrow is available",
      icon: <BorderColorIcon />,
      color: "info",
      images: [
        {
          date: "06/16/2025",
          url: "https://cesarawsassets.s3.us-west-1.amazonaws.com/20250623_192452.jpg",
          description: "Yuleni Sandoval signed Escrow Agreement",
        },
        {
          date: "06/16/2025",
          url: "https://cesarawsassets.s3.us-west-1.amazonaws.com/20250623_192414.jpg",
          description: "Inva Gonzalez signed Escrow Agreement",
        },
      ],
    },
    {
      time: "06/16/2025",
      title: "Michelle Confirmation Letter",
      description: "Confirmation Letter for Landlord Application",
      icon: <EmailIcon />,
      color: "grey",
      images: [
        {
          date: "",
          url: "https://cesarawsassets.s3.us-west-1.amazonaws.com/LD060756+Receipt+Confirmation+Letter+for+Landlord+Occupancy+Application+-+cesar.rios%40nakinc.org+-+Nu+Alpha+Kappa+Fraternity%2C+Inc.+Mail.pdf",
          description: "",
        },
      ],
    },
    {
      time: "06/25/2025",
      title: "Check Picked Up",
      description: "Lorena picks up check from Escrow Company",
      icon: <PaidIcon />,
      color: "success",
      images: [
        {
          date: "06/25/2025",
          url: "https://cesarawsassets.s3.us-west-1.amazonaws.com/Escrow+Receipt+(2).pdf",
          description: "Check Picked Up",
        },
      ],
    },
    {
      time: "07/08/2025",
      title: "Site Visit",
      description:
        "Spoke with Alfonso dicussing how it was not illegal but rather of illegal use.",
      icon: <LocationPinIcon />,
      color: "grey",
    },
    {
      time: "08/08/2025",
      title: "60 Day Deadline",
      description:
        "Have not received a call from Michelle Mathews since the email of 06/2025 nor heard anything from 3rd party.",
      icon: <DangerousIcon />,
      color: "error",
    },
    {
      time: "08/11/2025",
      title: "Order Issued to Property Owner",
      description: "",
      icon: <FreeCancellationIcon />,
      color: "info",
    },
    {
      time: "08/14/2025",
      title: "Call from Michelle Mathews",
      description:
        "Got a call stating that the application will not be approved due to recent findings from inspector and that it would require additional updates and will be treated as seperate units making me not a Mom and Pop landlord.",
      icon: <CallIcon />,
      color: "info",
    },
    {
      time: "09/17/2025",
      title: "Order Issued to Property Owner",
      description: "",
      icon: <FreeCancellationIcon />,
      color: "info",
    },
    {
      time: "09/19/2025",
      title: "Site Visit/Compliance Inspection",
      description: "",
      icon: <LocationPinIcon />,
      color: "grey",
    },
  ],
};

const extraDocumentation = [
  {
    url: "https://cesarawsassets.s3.us-west-1.amazonaws.com/Notice+of+Change+of+Management+(1).jpg",
    description: "April1st 2025 Parted Ways with Property Manager",
  },
];

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalImages, setModalImages] = useState([]);
  const [modalTitle, setModalTitle] = useState("");

  const handleOpenModal = (item, type = "images") => {
    if (type === "video" && item.video && item.video.length > 0) {
      setModalImages(item.video);
      setModalTitle(item.title + " - Video");
    } else {
      setModalImages(item.images || []);
      setModalTitle(
        item.title + (item.images && item.images.length > 0 ? " - Images" : "")
      );
    }
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setModalImages([]);
    setModalTitle("");
  };

  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <header className="w-full mb-4">
        {/* <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 w-full">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold">Lawsuit PDF</h1>
            <button
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
              onClick={() =>
                window.open(
                  "https://cesarawsassets.s3.us-west-1.amazonaws.com/Cesar+Rios+--+Complaint+(1).pdf",
                  "_blank"
                )
              }
            >
              Open PDF
            </button>
          </div>
        </div> */}
        <p className="text-lg font-semibold mt-2">
          Tenant Estoppel Certificate when I bought the home. 10/13/2022 Yuleni
          Sandoval included
        </p>
        <div className="flex mt-4 flex-col sm:flex-row sm:items-center sm:justify-between gap-2 w-full">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold">Estopel PDF</h1>
            <button
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
              onClick={() =>
                window.open(
                  "https://cesarawsassets.s3.us-west-1.amazonaws.com/1153+Estoppel+(1).jpg",
                  "_blank"
                )
              }
            >
              Open PDF
            </button>
          </div>
        </div>
      </header>

      <main className="flex flex-col mb-28 gap-12 row-start-2 w-full max-w-4xl mx-auto items-center sm:items-stretch">
        <div className="space-y-2 bg-white/80 rounded-lg shadow p-6 mb-2 flex flex-col items-center sm:items-start">
          <h2 className="text-2xl font-bold text-gray-800 mb-1 text-center sm:text-left">
            Parted with Property Manager Dre #01843068
          </h2>
          <button
            className="bg-blue-600 hover:bg-blue-700 transition text-white px-5 py-2 rounded-lg font-semibold shadow mt-1"
            onClick={() => {
              setModalImages(extraDocumentation);
              setModalTitle("Extra Documentation");
              setModalOpen(true);
            }}
          >
            View Documentation
          </button>
        </div>
        <div className="bg-white/80 rounded-lg shadow p-4">
          <Timeline position="alternate">
            {mockData.timeline.map((item, index) => (
              <TimelineItem key={index}>
                <TimelineOppositeContent
                  sx={{ m: "auto 0" }}
                  align="right"
                  variant="body2"
                  color="text.secondary"
                >
                  {item.time}
                </TimelineOppositeContent>
                <TimelineSeparator>
                  <TimelineConnector />
                  <TimelineDot color={item.color}>{item.icon}</TimelineDot>
                  <TimelineConnector />
                </TimelineSeparator>
                <TimelineContent sx={{ py: "12px", px: 2 }}>
                  <Typography
                    variant="h6"
                    component="span"
                    className="!font-bold !text-lg !text-gray-900"
                  >
                    {item.title}
                  </Typography>
                  <Typography className="!text-gray-700 !mb-2">
                    {item.description}
                  </Typography>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {item.images && item.images.length > 0 && (
                      <button
                        className="bg-blue-500 hover:bg-blue-600 transition text-white px-4 py-2 rounded shadow"
                        onClick={() => handleOpenModal(item, "images")}
                      >
                        View Images
                      </button>
                    )}
                    {item.video && item.video.length > 0 && (
                      <button
                        className="bg-blue-500 hover:bg-blue-600 transition text-white px-4 py-2 rounded shadow"
                        onClick={() => handleOpenModal(item, "video")}
                      >
                        View Video
                      </button>
                    )}
                  </div>
                </TimelineContent>
              </TimelineItem>
            ))}
          </Timeline>
        </div>
        <div className="flex justify-center items-center mt-2">
          <img
            src="https://cesarawsassets.s3.us-west-1.amazonaws.com/4+Units.jpg"
            alt="Timeline Image"
            width={1400}
            height={700}
            className="rounded-xl shadow-2xl max-w-full h-auto object-cover border border-gray-200"
          />
        </div>
      </main>

      {/* Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-white/30 backdrop-blur-sm"
          onClick={handleCloseModal}
        >
          <div
            className="bg-white rounded-lg shadow-lg max-w-lg w-full p-6 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 text-2xl"
              onClick={handleCloseModal}
              aria-label="Close"
            >
              &times;
            </button>
            <h2 className="text-xl font-bold mb-4">{modalTitle}</h2>
            <div className="space-y-4 max-h-[60vh] overflow-y-auto">
              {modalImages.map((doc, idx) => (
                <div
                  key={idx}
                  className="border rounded p-2 flex flex-col items-center"
                >
                  {/* Show date if available */}
                  {doc.date && (
                    <div className="mb-2 text-sm text-gray-600">{doc.date}</div>
                  )}
                  {/* Show PDF inline if url ends with .pdf */}
                  {doc.url && doc.url.toLowerCase().endsWith(".pdf") ? (
                    <iframe
                      src={doc.url}
                      title={doc.description || "PDF"}
                      className="w-full h-64 mb-2 border"
                    />
                  ) : doc.url && doc.url.toLowerCase().endsWith(".mp4") ? (
                    <video
                      controls
                      className="w-full h-64 mb-2 rounded shadow"
                      src={doc.url}
                      title={doc.description || "Video"}
                    >
                      Your browser does not support the video tag.
                    </video>
                  ) : doc.url ? (
                    <a
                      href={doc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mb-2 block"
                    >
                      <img
                        src={doc.url.replace(
                          "/view?usp=drive_link",
                          "/preview"
                        )}
                        alt={doc.description || "Documentation image"}
                        className="max-h-48 rounded shadow"
                        onError={(e) => (e.target.style.display = "none")}
                      />
                    </a>
                  ) : null}
                  <div className="text-center text-gray-800 text-sm">
                    {doc.description}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
