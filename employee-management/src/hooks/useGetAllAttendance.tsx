import { useQuery } from "@tanstack/react-query";
import { AxiosError } from "axios";
import api from "../api/axios-global";

export type AttendanceRecord = {
  _id: string;
  employee?: string | { _id: string; firstName: string; lastName: string; email?: string };
  date: string;
  checkIn?: string | null;
  checkOut?: string | null;
  workingHours?: number;
  status: string;
  attendanceType?: string;
  createdAt?: string;
  updatedAt?: string;
};

type GetAllAttendanceResponse = {
  message: string;
  count: number;
  attendance: AttendanceRecord[];
};

const getAllAttendance = async (): Promise<AttendanceRecord[]> => {
  try {
    const response = await api.get<GetAllAttendanceResponse>("/attendance/attendance");
    return response.data.attendance ?? [];
  } catch (error) {
    if (error instanceof AxiosError && error.response?.status === 404) {
      return [];
    }
    throw error;
  }
};

export default function useGetAllAttendance() {
  return useQuery({
    queryKey: ["attendance"],
    queryFn: getAllAttendance,
    retry: false,
  });
}
