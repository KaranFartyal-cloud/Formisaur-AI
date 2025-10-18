/* eslint-disable @typescript-eslint/no-explicit-any */

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Eye } from "lucide-react";

type Props = {
  noOfSubmissions: number;
  user: any;
};

const Analytics: React.FC<Props> = ({ noOfSubmissions, user }) => {
  return (
    <div>
      <Card className="w-[350px] shadow-md shadow-yellow-600">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="font-bold">
            {user.firstName} {user.lastName}
          </CardTitle>
          <Eye />
        </CardHeader>
        <CardContent>
          <div>{noOfSubmissions}</div>
          <p>Total submissions to your forms.</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default Analytics;
