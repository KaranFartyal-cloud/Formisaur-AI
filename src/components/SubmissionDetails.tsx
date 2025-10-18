/* eslint-disable @typescript-eslint/no-explicit-any */

import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

type props = {
  submission: any;
  index: number;
};

const SubmissionDetails: React.FC<props> = ({ submission, index }) => {
  console.log(submission);
  return (
    <div>
      <h1 className="font-bold text-2xl mb-4">Response - {index + 1}</h1>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Questions</TableHead>
            <TableHead>Answers</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {Object.entries(submission?.content).map(([k, value], index) => {
            return (
              <TableRow key={index}>
                <TableCell>{k}</TableCell>
                <TableCell>{String(value)}</TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
};

export default SubmissionDetails;
