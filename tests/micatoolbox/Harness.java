// Runs micaToolbox's original GabRat plugin and the micaToolbox DoG granularity steps
// on scenes exported by export_scenes.js, so CamoTwin's ports can be compared with them.
// Plugin settings (4 angles, sigma 3, gamma 1, frequency 2) are passed as ImageJ macro options.
import ij.*;import ij.process.*;import ij.gui.*;import ij.plugin.*;import ij.plugin.filter.*;import ij.measure.*;import java.nio.file.*;import java.util.*;
public class Harness{
 static Roi roiFrom(int[] m,int w,int h){ByteProcessor bp=new ByteProcessor(w,h);for(int i=0;i<w*h;i++)bp.set(i,m[i]>0?255:0);bp.setThreshold(255,255,ImageProcessor.NO_LUT_UPDATE);return ThresholdToSelection.run(new ImagePlus("m",bp));}
 // Equivalent of micaToolbox's DoG steps: Duplicate (ROI cropped to bounds), "Gaussian Blur..." inside the ROI (float accuracy 0.0002, outside-mask pixels restored), Subtract, SD within ROI
 static ImagePlus blurIn(ImagePlus imp,Roi roi,double s){imp.setRoi(roi);ImagePlus D=new Duplicator().run(imp);Roi r=(Roi)roi.clone();r.setLocation(0,0);D.setRoi(r);
  ImageProcessor ip=D.getProcessor();ip.setRoi(r);ip.snapshot();new GaussianBlur().blurGaussian(ip,s,s,0.0002);ip.reset(ip.getMask());D.setRoi(r);return D;}
 static double[] gran(ImagePlus imp,Roi roi,double[] sc){ImagePlus A=blurIn(imp,roi,sc[0]);double[] E=new double[sc.length-1];
  for(int i=0;i<sc.length-1;i++){ImagePlus B=blurIn(imp,roi,sc[i+1]);FloatProcessor d=(FloatProcessor)A.getProcessor().duplicate().convertToFloat();
   float[] pa=(float[])d.getPixels(),pb=(float[])B.getProcessor().convertToFloat().getPixels();for(int k=0;k<pa.length;k++)pa[k]-=pb[k];
   Roi r=(Roi)A.getRoi().clone();d.setRoi(r);E[i]=ImageStatistics.getStatistics(d,ImageStatistics.STD_DEV,null).stdDev;A=B;}
  return E;}
 public static void main(String[] a)throws Exception{Thread.currentThread().setName("Run$_harness");int n=Integer.parseInt(a[0]);double[] sc=Arrays.stream(a[1].split(",")).mapToDouble(Double::parseDouble).toArray();
  StringBuilder sb=new StringBuilder();
  for(int k=0;k<n;k++){List<String> L=Files.readAllLines(Paths.get("/tmp/val/c"+k+".txt"));String[] wh=L.get(0).split(" ");int w=Integer.parseInt(wh[0]),h=Integer.parseInt(wh[1]);
   float[] px=new float[w*h];String[] t=L.get(1).split(" ");for(int i=0;i<w*h;i++)px[i]=Float.parseFloat(t[i]);
   int[] body=Arrays.stream(L.get(2).split(" ")).mapToInt(Integer::parseInt).toArray(),ring=Arrays.stream(L.get(3).split(" ")).mapToInt(Integer::parseInt).toArray();
   ImagePlus imp=new ImagePlus("c"+k,new FloatProcessor(w,h,px));Roi rb=roiFrom(body,w,h),rr=roiFrom(ring,w,h);
   imp.setRoi(rb);WindowManager.setTempCurrentImage(imp);ResultsTable.getResultsTable().reset();
   Macro.setOptions(Thread.currentThread(),"number_of_angles=4 sigma=3 gamma=1 frequency=2 label=c"+k+" ");
   new GabRat_Disruption().run("");Macro.setOptions(Thread.currentThread(),null);
   ResultsTable rt=ResultsTable.getResultsTable();double g=rt.getValue("GabRat",rt.size()-1);
   double[] ep=gran(imp,rb,sc),eb=gran(imp,rr,sc);
   sb.append(k).append(" ").append(g).append(" ").append(Arrays.toString(ep).replaceAll("[\\[\\] ]","")).append(" ").append(Arrays.toString(eb).replaceAll("[\\[\\] ]","")).append("\n");}
  Files.write(Paths.get("/tmp/val/java.txt"),sb.toString().getBytes());System.out.println("done");}}
