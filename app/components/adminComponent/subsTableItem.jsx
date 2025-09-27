"use client";
import React from "react";
// mongoId, deleteEmail, email, date
export default function SubsTableItem(props) {
  const emailDate = new Date(props.date);
  return (
    <tr className="bg-white border-b text-left">
      <th
        scope="row"
        className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap"
      >
        {props.email ? props.email : "No Email"}
      </th>
      <td className="px-6 py-4 hidden sm:block ">{emailDate.toDateString()}</td>
      <td
        className="px-6 py-4 cursor-pointer"
        onClick={() => props.deleteEmail(props.mongoId)}
      >
        X
      </td>
    </tr>
  );
}
