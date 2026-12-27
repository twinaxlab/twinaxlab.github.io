// Questions and answers; `more` is a page under /docs/ or on the site. Answers are plain text.
export const faq = [
  ["Before you install", [
    ["Is it free?", "Yes. twinax lab is open source under Apache-2.0, and there is one edition with every feature.", "licence/"],
    ["Which system do I need?", "For yourself, a Windows or Linux PC: use the desktop app or a browser. The labs run on a twinax lab server, which needs 64-bit Linux on an Intel or AMD processor. That can be the same Linux PC, another computer, or a virtual machine on your Windows PC. The packages install on Debian-based, Ubuntu-based and Red Hat-based distributions.", "docs/start/requirements/"],
    ["Can I run it in a virtual machine?", "Yes, in VMware, VirtualBox, KVM or Hyper-V. Turn on nested virtualisation for the machine, or virtual devices will not start.", "docs/start/virtual-machine/"],
    ["Does it run on Windows or a Mac?", "The app does: on Windows it has its own window, on an Intel Mac it opens in the browser. The server runs on Linux, on another computer or in a virtual machine on yours. ARM processors, Apple silicon included, are not supported.", "docs/start/virtual-machine/"],
    ["Which browsers work?", "Any browser based on Chromium, such as Chrome, Edge, Brave, Opera or Vivaldi. Firefox is on the roadmap.", "roadmap/"],
    ["Does it need the internet?", "No. Installing pulls packages from your distribution, and some ready-made devices are fetched the first time you use them. After that a lab runs offline.", "docs/start/install/"],
  ]],
  ["Moving from another platform", [
    ["Can I move from EVE-NG or PNETLab?", "Yes. twinax lab reads the old server's disk and brings labs, images, accounts with their passwords, your templates and the disks of your devices. Single .unl labs can be imported in the browser.", "docs/migrate/eve-ng-and-pnetlab/"],
    ["Can I move from GNS3?", "Yes, from GNS3 2.2 and 3. Pick a project on your GNS3 server or choose a portable project file. The devices keep their disks and configs.", "docs/migrate/gns3/"],
    ["Can I import containerlab or netlab topologies?", "Yes. Containers, cEOS and virtual machines come from containerlab with their links and startup configs. A netlab topology brings its devices, links and addressing.", "docs/migrate/containerlab-and-netlab/"],
    ["What happens to my old server?", "Nothing. twinax lab only reads it. Keep it until you have worked on the new one for a while.", "docs/migrate/overview/"],
  ]],
  ["Images and devices", [
    ["Where do I get images?", "From the vendor, with your account or a trial. FRRouting routers, Debian hosts, switches and PCs work without one.", "docs/images/upload/"],
    ["My image is not in the list. Can I use it?", "If it runs on QEMU, use the generic QEMU type or make your own device type from a similar one.", "docs/devices/your-own-type/"],
    ["The image is uploaded but the device does not find it.", "Its folder name has to start with the name of the device definition. The Images page marks an image with the wrong name and says what to change.", "docs/images/names/"],
    ["Can I use IOL images?", "Yes, with your own image and licence key. Enter the key on the Machines page.", "docs/images/iol/"],
    ["Do containers need Docker?", "No. twinax lab pulls the images itself and runs them without Docker.", "docs/devices/containers/"],
  ]],
  ["Working with labs", [
    ["How many devices can a lab have?", "Up to 255. Memory and processors usually set the limit before that; add machines to get more.", "docs/how-it-works/limits/"],
    ["Can I run two labs at once?", "Yes. Each device has a console of its own, even when both labs use the same device numbers.", "docs/how-it-works/limits/"],
    ["Can several people work in one lab?", "Yes. Open the same lab and you see each other's changes as they happen.", "docs/labs/share/"],
    ["Can I use it for a class?", "Yes. Give each student an account with a folder, a copy of the lab and a memory limit. The workbook checks their work, and a timer can end an exam.", "docs/admin/class/"],
    ["Can a lab reach the internet or my network?", "Yes. Connect a device to the NAT cloud for the internet, or to one of the server's own network cards for your network.", "docs/cables/outside/"],
    ["Do my devices keep their configuration?", "Yes. Stop and start a device and it is as you saved it. Wipe a device to start it from scratch.", "docs/devices/settings/"],
  ]],
  ["Running the server", [
    ["What happens to my labs when the server restarts?", "The devices that were running start again by themselves, from their own disks.", "docs/admin/restarts/"],
    ["How do I update?", "From Settings, Updates in the browser. Labs, images and accounts stay.", "docs/admin/update/"],
    ["How do I back up?", "Settings, Backups makes one file with every lab, account and setting, on demand or every day.", "docs/admin/backups/"],
    ["Can I use more than one machine?", "Yes. Install the machine package on another Linux machine and add it by its IP address.", "docs/cluster/add-a-machine/"],
  ]],
];
