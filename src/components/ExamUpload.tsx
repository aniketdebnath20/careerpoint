'use client';

import { useEffect, useState, ChangeEvent } from 'react';
import { supabase } from '../../src/app/supabase/client';

interface Student {
  id: string;
  name: string;
}

export default function ExamUpload() {
  const [title, setTitle] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [examDate, setExamDate] = useState<string>('');
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedStudents, setSelectedStudents] = useState<string[]>([]);

  // Fetch students on load
  const fetchStudents = async () => {
    const { data, error } = await supabase.from('students').select('*');
    if (error) console.error(error);
    else setStudents(data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Upload Exam
  const handleUploadExam = async () => {
    if (!title || !description || !examDate || !pdfFile) {
      alert('Fill all fields and select a PDF');
      return;
    }

    // Upload PDF to Supabase Storage
    const fileExt = pdfFile.name.split('.').pop();
    const filePath = `exams/${Date.now()}.${fileExt}`;

    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('exam-results')
      .upload(filePath, pdfFile);

    if (uploadError) {
      console.error(uploadError);
      alert('Error uploading PDF');
      return;
    }

    const pdfUrl = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/exam-results/${filePath}`;

    // Insert exam record
    const { data: examData, error: examError } = await supabase
      .from('exams')
      .insert([{ title, description, date: examDate, pdf_url: pdfUrl }])
      .select();

    if (examError || !examData) {
      console.error(examError);
      alert('Error adding exam');
      return;
    }

    const examId = examData[0].id;

    // Insert exam attendance records
    const attendanceRecords = selectedStudents.map((studentId) => ({
      exam_id: examId,
      student_id: studentId,
    }));

    const { error: attendanceError } = await supabase
      .from('exam_attendance')
      .insert(attendanceRecords);

    if (attendanceError) {
      console.error(attendanceError);
      alert('Error marking attendance');
      return;
    }

    alert('Exam and attendance saved successfully!');
    // Optional: Reset form after upload
    setTitle('');
    setDescription('');
    setExamDate('');
    setPdfFile(null);
    setSelectedStudents([]);
  };

  return (
    <div>
      <h2>Upload Exam Result</h2>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <input
        type="date"
        value={examDate}
        onChange={(e) => setExamDate(e.target.value)}
      />
      <input
        type="file"
        accept="application/pdf"
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
          setPdfFile(e.target.files ? e.target.files[0] : null)
        }
      />

      <h3>Select Present Students</h3>
      {students.map((student) => (
        <label key={student.id} style={{ display: 'block' }}>
          <input
            type="checkbox"
            value={student.id}
            checked={selectedStudents.includes(student.id)}
            onChange={(e) => {
              const id = e.target.value;
              if (e.target.checked) {
                setSelectedStudents((prev) => [...prev, id]);
              } else {
                setSelectedStudents((prev) => prev.filter((s) => s !== id));
              }
            }}
          />
          {student.name}
        </label>
      ))}

      <button onClick={handleUploadExam}>Upload Exam</button>
    </div>
  );
}
